-- WORKFORCE360 AI: initial multi-tenant relational schema
-- Passwords are never stored in this schema as plaintext.

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE organisations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    industry VARCHAR(100),
    organisation_size VARCHAR(50),
    country_code CHAR(2) NOT NULL DEFAULT 'IN',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (organisation_id, name),
    UNIQUE (id, organisation_id)
);

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
    email VARCHAR(254) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(200) NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (organisation_id, email),
    UNIQUE (id, organisation_id)
);

CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(60) NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE user_roles (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id UUID NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
    organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id, organisation_id) REFERENCES users(id, organisation_id) ON DELETE CASCADE
);

CREATE TABLE job_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
    department_id UUID,
    title VARCHAR(160) NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    FOREIGN KEY (department_id, organisation_id) REFERENCES departments(id, organisation_id),
    UNIQUE (id, organisation_id)
);

CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
    department_id UUID,
    job_role_id UUID,
    employee_code VARCHAR(80) NOT NULL,
    full_name VARCHAR(200) NOT NULL,
    work_email VARCHAR(254),
    experience_years NUMERIC(5,2) CHECK (experience_years >= 0),
    employment_status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE'
        CHECK (employment_status IN ('ACTIVE', 'ON_LEAVE', 'INACTIVE')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    FOREIGN KEY (department_id, organisation_id) REFERENCES departments(id, organisation_id),
    FOREIGN KEY (job_role_id, organisation_id) REFERENCES job_roles(id, organisation_id),
    UNIQUE (organisation_id, employee_code),
    UNIQUE (id, organisation_id)
);

CREATE TABLE skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(160) NOT NULL UNIQUE,
    description TEXT,
    category VARCHAR(100),
    taxonomy_source VARCHAR(50),
    external_reference VARCHAR(160),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE employee_skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL,
    skill_id UUID NOT NULL REFERENCES skills(id) ON DELETE RESTRICT,
    proficiency_level SMALLINT NOT NULL CHECK (proficiency_level BETWEEN 1 AND 5),
    evidence_source VARCHAR(40) NOT NULL
        CHECK (evidence_source IN ('ASSESSMENT', 'SELF_REPORTED', 'MANAGER_REPORTED', 'INFERRED')),
    assessed_at TIMESTAMPTZ,
    FOREIGN KEY (employee_id, organisation_id) REFERENCES employees(id, organisation_id) ON DELETE CASCADE,
    UNIQUE (employee_id, skill_id)
);

CREATE TABLE job_requirements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
    job_role_id UUID NOT NULL,
    skill_id UUID NOT NULL REFERENCES skills(id) ON DELETE RESTRICT,
    required_proficiency SMALLINT NOT NULL CHECK (required_proficiency BETWEEN 1 AND 5),
    importance_weight NUMERIC(6,3) NOT NULL DEFAULT 1 CHECK (importance_weight > 0),
    is_mandatory BOOLEAN NOT NULL DEFAULT FALSE,
    FOREIGN KEY (job_role_id, organisation_id) REFERENCES job_roles(id, organisation_id) ON DELETE CASCADE,
    UNIQUE (job_role_id, skill_id)
);

CREATE TABLE training_programs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
    name VARCHAR(200) NOT NULL,
    provider VARCHAR(200),
    duration_days INTEGER CHECK (duration_days IS NULL OR duration_days >= 0),
    estimated_cost NUMERIC(14,2) CHECK (estimated_cost IS NULL OR estimated_cost >= 0),
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (id, organisation_id)
);

CREATE TABLE training_skills (
    training_program_id UUID NOT NULL REFERENCES training_programs(id) ON DELETE CASCADE,
    skill_id UUID NOT NULL REFERENCES skills(id) ON DELETE RESTRICT,
    target_proficiency SMALLINT CHECK (target_proficiency BETWEEN 1 AND 5),
    PRIMARY KEY (training_program_id, skill_id)
);

CREATE TABLE training_participation (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL,
    training_program_id UUID NOT NULL REFERENCES training_programs(id) ON DELETE RESTRICT,
    status VARCHAR(30) NOT NULL DEFAULT 'PLANNED'
        CHECK (status IN ('PLANNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED')),
    started_on DATE,
    completed_on DATE,
    outcome_notes TEXT,
    FOREIGN KEY (employee_id, organisation_id) REFERENCES employees(id, organisation_id) ON DELETE CASCADE,
    FOREIGN KEY (training_program_id, organisation_id) REFERENCES training_programs(id, organisation_id) ON DELETE RESTRICT
);

CREATE TABLE workforce_scenarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
    created_by UUID,
    scenario_name VARCHAR(200) NOT NULL,
    total_positions INTEGER NOT NULL CHECK (total_positions > 0),
    budget_limit NUMERIC(14,2) CHECK (budget_limit IS NULL OR budget_limit >= 0),
    required_by DATE,
    urgency_level VARCHAR(20) NOT NULL DEFAULT 'MEDIUM'
        CHECK (urgency_level IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
    status VARCHAR(20) NOT NULL DEFAULT 'DRAFT'
        CHECK (status IN ('DRAFT', 'ANALYSED', 'APPROVED', 'ARCHIVED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    FOREIGN KEY (created_by, organisation_id) REFERENCES users(id, organisation_id),
    UNIQUE (id, organisation_id)
);

CREATE TABLE decision_alternatives (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
    scenario_id UUID NOT NULL REFERENCES workforce_scenarios(id) ON DELETE CASCADE,
    strategy_type VARCHAR(20) NOT NULL
        CHECK (strategy_type IN ('HIRE', 'TRAIN', 'REDEPLOY', 'HYBRID')),
    estimated_cost NUMERIC(14,2) CHECK (estimated_cost IS NULL OR estimated_cost >= 0),
    estimated_days INTEGER CHECK (estimated_days IS NULL OR estimated_days >= 0),
    readiness_score NUMERIC(5,2) CHECK (readiness_score BETWEEN 0 AND 100),
    operational_risk NUMERIC(5,2) CHECK (operational_risk BETWEEN 0 AND 100),
    feasibility_status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
        CHECK (feasibility_status IN ('PENDING', 'FEASIBLE', 'INFEASIBLE')),
    explanation JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    FOREIGN KEY (scenario_id, organisation_id) REFERENCES workforce_scenarios(id, organisation_id) ON DELETE CASCADE,
    UNIQUE (id, organisation_id)
);

CREATE TABLE model_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    model_name VARCHAR(160) NOT NULL,
    version VARCHAR(80) NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (model_name, version)
);

CREATE TABLE recommendations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
    alternative_id UUID NOT NULL REFERENCES decision_alternatives(id) ON DELETE CASCADE,
    model_version_id UUID REFERENCES model_versions(id) ON DELETE SET NULL,
    recommendation_text TEXT NOT NULL,
    explanation JSONB NOT NULL DEFAULT '{}'::jsonb,
    confidence NUMERIC(5,4) CHECK (confidence IS NULL OR confidence BETWEEN 0 AND 1),
    human_review_status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
        CHECK (human_review_status IN ('PENDING', 'ACCEPTED', 'OVERRIDDEN', 'REJECTED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    FOREIGN KEY (alternative_id, organisation_id) REFERENCES decision_alternatives(id, organisation_id) ON DELETE CASCADE
);

CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
    user_id UUID,
    action VARCHAR(120) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id UUID,
    details JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    FOREIGN KEY (user_id, organisation_id) REFERENCES users(id, organisation_id)
);

CREATE INDEX idx_employees_org_department ON employees(organisation_id, department_id);
CREATE INDEX idx_employee_skills_employee ON employee_skills(employee_id);
CREATE INDEX idx_job_requirements_role ON job_requirements(job_role_id);
CREATE INDEX idx_workforce_scenarios_org ON workforce_scenarios(organisation_id, created_at DESC);
CREATE INDEX idx_decision_alternatives_scenario ON decision_alternatives(scenario_id);
CREATE INDEX idx_recommendations_org ON recommendations(organisation_id, created_at DESC);
CREATE INDEX idx_audit_logs_org_created ON audit_logs(organisation_id, created_at DESC);
