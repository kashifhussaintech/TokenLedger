create table if not exists tl_limits(bucket text,period timestamptz,n int,primary key(bucket,period));
create table if not exists tl_leads(id bigint generated always as identity primary key, created_at timestamptz default now(), email text, company text, role text, spend text, report text, interest text);
alter table tl_limits enable row level security;
alter table tl_leads enable row level security;
