-- Student Task Tracker: tasks table
create table tasks (
  id bigint generated always as identity primary key,
  title text not null,
  description text not null default '',
  priority text not null default 'Medium' check (priority in ('Low', 'Medium', 'High')),
  "dueDate" date not null,
  status text not null default 'Pending' check (status in ('Pending', 'Done')),
  created_at timestamptz default now()
);

-- Keep the table private: only our backend (secret key) can use it
alter table tasks enable row level security;
grant select, insert, update, delete on table public.tasks to service_role;

-- Sample data
insert into tasks (title, description, priority, "dueDate", status) values
  ('Finish Web Tech project', 'Build CRUD app with React and Express', 'High', '2026-12-23', 'Pending'),
  ('Read DBMS chapter 5', 'Normalization notes', 'Medium', '2026-12-28', 'Pending'),
  ('Submit OOP assignment', 'Upload on LMS', 'Low', '2026-12-20', 'Done');