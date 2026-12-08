import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQueryClient, useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { useState } from "react";
import { getOwnerAccess, updateBeds, addGalleryPhoto, removeGalleryPhoto } from "@/lib/lotus.functions";
import { lotusQueryOptions } from "@/lib/lotus-query";
import { properties, type PropertyListing } from "@/lib/properties";
import { galleryCategories } from "@/components/LotusExperiences";
import { supabase } from "@/integrations/supabase/client";

const ownerQuery = () => queryOptions({ queryKey: ["owner-access"], queryFn: () => getOwnerAccess() });
export const Route = createFileRoute("/_authenticated/owner")({
  loader: async ({ context }) => { await context.queryClient.ensureQueryData(ownerQuery()); await context.queryClient.ensureQueryData(lotusQueryOptions()); },
  component: OwnerDashboard,
  errorComponent: ({ error }) => <div className="site-container section"><h1>Owner access couldn’t be loaded.</h1><p>{error instanceof Error ? error.message : "Please try again."}</p><Link to="/auth">Return to sign-in</Link></div>,
  notFoundComponent: () => <p>Owner page not found.</p>,
  head: () => ({ meta: [{ title: "Owner dashboard | Lotus PG" }, { name: "description", content: "Manage free beds and real property photos for Lotus PG." }, { property: "og:title", content: "Owner dashboard | Lotus PG" }, { property: "og:description", content: "Approved owner management." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
});
function OwnerDashboard() {
  const { data: access } = useSuspenseQuery(ownerQuery());
  const { data } = useSuspenseQuery(lotusQueryOptions());
  const queryClient = useQueryClient();
  const navigate = Route.useNavigate();
  const router = useRouter();
  const [propertyId, setPropertyId] = useState<PropertyListing["id"]>("thoraipakkam");
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>("Rooms");
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [notice, setNotice] = useState("");
  const [fileKey, setFileKey] = useState(0);
  const addPhoto = useServerFn(addGalleryPhoto);
  const removePhoto = useServerFn(removeGalleryPhoto);
  const refresh = async () => { await queryClient.invalidateQueries({ queryKey: ["public-lotus"] }); };
  const upload = useMutation({ mutationFn: async () => {
    if (!file || !caption.trim()) throw new Error("Choose a photo and add a caption.");
    const extension = ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" } as Record<string, string>)[file.type];
    if (!extension || file.size > 8 * 1024 * 1024) throw new Error("Use a JPG, PNG or WebP photo under 8 MB.");
    const decoded = await createImageBitmap(file).catch(() => null);
    if (!decoded) throw new Error("This file could not be read as a photo.");
    decoded.close();
    const path = `photos/${crypto.randomUUID()}.${extension}`;
    const stored = await supabase.storage.from("lotus-gallery").upload(path, file, { contentType: file.type, upsert: false });
    if (stored.error) throw new Error("Upload failed. Check owner access and try again.");
    try { await addPhoto({ data: { propertyId, category, caption, path } }); }
    catch (error) { await supabase.storage.from("lotus-gallery").remove([path]); throw error; }
  }, onSuccess: async () => { setNotice("Photo added to the website."); setCaption(""); setFile(null); setFileKey((value) => value + 1); await refresh(); }, onError: (error) => setNotice(error.message) });
  const remove = useMutation({ mutationFn: removePhoto, onSuccess: async () => { setNotice("Photo removed from the website."); await refresh(); }, onError: (error) => setNotice(error.message) });
  async function signOut() { await queryClient.cancelQueries(); queryClient.clear(); await supabase.auth.signOut(); await navigate({ to: "/auth", replace: true }); }
  return <main className="owner-page site-container"><header className="owner-header"><Link to="/" search={{ filter: "all", gallery: "Rooms", commute: "IT Parks", match: "" }} className="wordmark">Lotus PG<span>Owner workspace</span></Link><div><Link to="/" search={{ filter: "all", gallery: "Rooms", commute: "IT Parks", match: "" }} className="btn btn-outline">View website</Link><button className="btn btn-outline" onClick={() => { void signOut(); }}>Sign out</button></div></header>{!access.allowed ? <section className="owner-panel"><h1>Owner approval required.</h1><p>Your account is signed in, but it is not an approved owner account. Use the owner email approved for this website. No property changes are permitted.</p><button className="btn btn-primary" onClick={() => { void queryClient.invalidateQueries({ queryKey: ["owner-access"] }); void router.invalidate(); }}>Check access again</button></section> : <><section className="owner-intro"><span className="eyebrow">Keep your residents in the know</span><h1>Welcome to your Lotus workspace.</h1><p>Publish accurate free-bed counts and upload real photos whenever you’re ready.</p></section><section className="owner-panel"><h2>Bed availability</h2><p>Count free beds, not rooms. Leave a count unknown if you haven’t checked it. Each save is time-stamped.</p>{properties.map((property) => <div className="owner-property" key={property.id}><h3>{property.name}</h3>{property.sharingOptions.map((sharing) => <BedEditor key={`${property.id}-${sharing}-${data.beds.find((row) => row.property_id === property.id && row.sharing === sharing)?.updated_at ?? "empty"}`} propertyId={property.id} sharing={sharing} count={data.beds.find((row) => row.property_id === property.id && row.sharing === sharing)?.beds_left ?? null} />)}</div>)}</section><section className="owner-panel"><h2>Property photos</h2><p>Upload only real photos of your properties. JPG, PNG or WebP, up to 8 MB. Public gallery shows the latest 60 photos.</p><form className="booking-fields" onSubmit={(event) => { event.preventDefault(); setNotice(""); upload.mutate(); }}><label>Photo property<select value={propertyId} onChange={(event) => { const id = properties.find((item) => item.id === event.target.value)?.id; if (id) setPropertyId(id); }}>{properties.map((property) => <option key={property.id} value={property.id}>{property.name}</option>)}</select></label><label>Photo category<select value={category} onChange={(event) => setCategory(galleryCategories.find((item) => item === event.target.value) ?? "Rooms")}>{galleryCategories.map((item) => <option key={item}>{item}</option>)}</select></label><label>Photo caption<input required maxLength={200} value={caption} onChange={(event) => setCaption(event.target.value)} /></label><label>Choose property photo<input key={fileKey} type="file" required accept="image/jpeg,image/png,image/webp" onChange={(event) => setFile(event.target.files?.[0] ?? null)} /></label><button className="btn btn-primary" disabled={upload.isPending}>{upload.isPending ? "Uploading…" : "Upload photo"}</button></form><p role="status">{notice}</p><div className="owner-photo-grid">{data.photos.map((photo) => <figure key={photo.id}><img src={photo.url} alt={photo.caption} width={400} height={300} loading="lazy" /><figcaption>{photo.caption} · {photo.category}</figcaption><button className="btn btn-outline" disabled={remove.isPending} onClick={() => { if (window.confirm(`Remove “${photo.caption}” from the website?`)) remove.mutate({ data: { id: photo.id } }); }}>Remove photo</button></figure>)}</div></section></>}</main>;
}
function BedEditor({ propertyId, sharing, count }: { propertyId: string; sharing: string; count: number | null }) {
  const [value, setValue] = useState(count === null ? "" : String(count));
  const queryClient = useQueryClient();
  const save = useServerFn(updateBeds);
  const mutation = useMutation({ mutationFn: save, onSuccess: () => { void queryClient.invalidateQueries({ queryKey: ["public-lotus"] }); } });
  return <form className="owner-bed-row" onSubmit={(event) => { event.preventDefault(); mutation.mutate({ data: { propertyId, sharing, count: value === "" ? null : Number(value) } }); }}><label>{sharing} free beds<input aria-label={`${propertyId} ${sharing} free beds`} type="number" min={0} max={1000} step={1} placeholder="Unknown" value={value} onChange={(event) => setValue(event.target.value)} /></label><button className="btn btn-primary" disabled={mutation.isPending}>{mutation.isPending ? "Saving…" : "Save count"}</button><span role="status">{mutation.isError ? mutation.error.message : mutation.isSuccess ? "Count saved" : ""}</span></form>;
}