-- passwords hashed with bcrypt for '123456' (use the app to register in production)
INSERT INTO users (name, email, password_hash) VALUES
('Project Owner', 'owner@example.com', '$2b$10$H2qC9l8u9j0k7dX3NqR2Yu1rB2J5s9QqkL7dEwz7q3J9bQe5z1x2W'),
('Developer One', 'dev1@example.com', '$2b$10$H2qC9l8u9j0k7dX3NqR2Yu1rB2J5s9QqkL7dEwz7q3J9bQe5z1x2W'),
('QA Tester', 'qa@example.com', '$2b$10$H2qC9l8u9j0k7dX3NqR2Yu1rB2J5s9QqkL7dEwz7q3J9bQe5z1x2W');

INSERT INTO projects (name, description, owner_id) VALUES
('Website Redesign', 'Redesign the corporate site', 1),
('Mobile App', 'Build the new mobile experience', 1);

INSERT INTO tasks (project_id, title, description, status, assignee_id, position) VALUES
(1, 'Design landing page', 'Create mockups for landing', 'inprogress', 2, 1),
(1, 'Implement header', 'Make responsive header', 'todo', 2, 2),
(2, 'Setup project repo', 'Initialize repo and CI', 'done', 2, 1);

INSERT INTO comments (task_id, user_id, content) VALUES
(1, 2, 'Working on first draft'),
(1, 1, 'Looks great, ping me when ready');
