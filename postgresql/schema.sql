-- 1. Unit of Measure Table
CREATE TABLE IF NOT EXISTS uom (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(15) UNIQUE NOT NULL,
  description TEXT
);

-- 2. Medical Test Categories Table
CREATE TABLE IF NOT EXISTS testcategories (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  description TEXT
);

-- 3. Medical Tests Table
CREATE TABLE IF NOT EXISTS medicaltests (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  iduom BIGINT REFERENCES uom(id),
  idcategory BIGINT REFERENCES testcategories(id),
  normalmin REAL,
  normalmax REAL
);
