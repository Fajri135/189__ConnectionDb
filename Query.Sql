CREATE TABLE biodata (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100),
    nim VARCHAR(20) UNIQUE,
    kelas VARCHAR(10)
);

INSERT INTO biodata (nama, nim, kelas) VALUES 
('Abra Yudhistira', '20220140001', 'TI-JA'),
('Muhammad Fajri', '20230140002', 'TI-JA');