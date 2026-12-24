-- VedanAI Seed Data
-- Run after schema.sql: mysql -u root -p vedanai < backend/database/seed.sql

USE vedanai;

INSERT IGNORE INTO users (name, email, role, status, joined) VALUES
  ('Alina Mclourd',     'alina.mclourd@architect.com',  'Admin',  'active',    '2024-01-12'),
  ('Ella-Rose Henry',   'ella.henry@architect.com',     'Editor', 'active',    '2024-02-03'),
  ('Ruben Tillman',     'ruben.tillman@architect.com',  'Editor', 'active',    '2024-03-21'),
  ('Vinnie Wagstaff',   'vinnie.w@architect.com',       'Viewer', 'pending',   '2024-05-09'),
  ('Eliot Huber',       'eliot.huber@architect.com',    'Admin',  'active',    '2024-05-30'),
  ('Brodie Valenzuela', 'brodie.v@architect.com',       'Viewer', 'suspended', '2024-06-18'),
  ('Marisol Ortega',    'marisol.ortega@architect.com', 'Editor', 'active',    '2024-07-02'),
  ('Kenji Watanabe',    'kenji.w@architect.com',        'Viewer', 'active',    '2024-08-14'),
  ('Priya Sharma',      'priya.sharma@architect.com',   'Editor', 'pending',   '2024-09-01');
