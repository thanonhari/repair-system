-- สร้างตารางผู้ใช้
CREATE TABLE users (
    uuid TEXT PRIMARY KEY,
    line_user_id TEXT UNIQUE,
    line_picture_url TEXT,
    line_display_name TEXT,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    position TEXT NOT NULL,
    department TEXT NOT NULL,
    location TEXT NOT NULL,
    phone TEXT NOT NULL,
    role TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- สร้างตารางงานซ่อม
CREATE TABLE tickets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ticket_id TEXT UNIQUE NOT NULL,
    user_uuid TEXT NOT NULL,
    asset_name TEXT NOT NULL,
    asset_number TEXT NOT NULL,
    issue_description TEXT NOT NULL,
    image_url TEXT,
    status TEXT DEFAULT 'pending',
    assigned_technician TEXT,
    report_date DATE NOT NULL,
    report_time TIME NOT NULL,
    repair_date DATE,
    repair_time TIME,
    repair_summary TEXT,
    pdpa_consent BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_uuid) REFERENCES users(uuid)
);

-- สร้างตารางประเมินผล
CREATE TABLE evaluations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ticket_id TEXT NOT NULL,
    overall_score INTEGER,
    comments TEXT,
    technician_name TEXT,
    requester_name TEXT,
    problem_description TEXT,
    repair_start_date DATE,
    repair_completion_date DATE,
    repair_solution TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ticket_id) REFERENCES tickets(ticket_id)
);