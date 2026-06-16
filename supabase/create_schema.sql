-- supabase/create_schema.sql
create table if not exists public.products (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  description   text,
  price         numeric(10,2) not null,
  image_url     text,
  created_at    timestamp with time zone default now()
);

-- Sample data (replace image URLs with your own assets if desired)
insert into public.products (name, description, price, image_url) values
('Elegant Chair', 'Modern ergonomic chair with plush cushioning.', 129.99, 'https://picsum.photos/seed/chair/400/300'),
('Sleek Lamp', 'Minimalist LED desk lamp with touch dimmer.', 59.50, 'https://picsum.photos/seed/lamp/400/300'),
('Cozy Sofa', 'Spacious sofa with soft fabric upholstery.', 799.00, 'https://picsum.photos/seed/sofa/400/300')
on conflict do nothing;
