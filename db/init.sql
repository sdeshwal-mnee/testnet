-- db/init.sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL
);

-- Store the second part of the flag here, accessible via a RCE command.
-- The user needs to find a way to read this.
CREATE TABLE secrets (
    id SERIAL PRIMARY KEY,
    secret_data TEXT
);

INSERT INTO secrets (secret_data) VALUES ('The final stage, Operation Chimera, will begin when the stars align.');
