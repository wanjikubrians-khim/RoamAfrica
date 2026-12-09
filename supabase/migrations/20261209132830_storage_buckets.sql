-- Storage buckets and access policies for RoamAfrica media

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('destinations', 'destinations', true, 52428800, array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm']),
  ('packages', 'packages', true, 52428800, array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm']),
  ('gallery', 'gallery', true, 104857600, array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm']),
  ('blog', 'blog', true, 20971520, array['image/jpeg', 'image/png', 'image/webp']),
  ('reviews', 'reviews', true, 10485760, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

-- Public read access for all media buckets
create policy "Public read access for media buckets"
  on storage.objects for select
  using (bucket_id in ('destinations', 'packages', 'gallery', 'blog', 'reviews'));

-- Admin write/update/delete access for catalog and gallery buckets
create policy "Admins can upload media"
  on storage.objects for insert
  with check (
    bucket_id in ('destinations', 'packages', 'gallery', 'blog', 'reviews')
    and public.is_admin()
  );

create policy "Admins can update media"
  on storage.objects for update
  using (
    bucket_id in ('destinations', 'packages', 'gallery', 'blog', 'reviews')
    and public.is_admin()
  );

create policy "Admins can delete media"
  on storage.objects for delete
  using (
    bucket_id in ('destinations', 'packages', 'gallery', 'blog', 'reviews')
    and public.is_admin()
  );

-- Public upload access for client review photos (size and mime limited at bucket level)
create policy "Public can upload review photos"
  on storage.objects for insert
  with check (bucket_id = 'reviews');
