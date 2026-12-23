
INSERT INTO roles (name, description)
VALUES
    (
        'ORG_ADMIN',
        'Organisation Administrator with organisation-wide administrative access.'
    ),
    (
        'HR_MANAGER',
        'Manages human resources operations and workforce planning.'
    ),
    (
        'HR_ANALYST',
        'Analyses workforce data, skills, costs and business metrics.'
    ),
    (
        'DEPARTMENT_MANAGER',
        'Manages workforce requirements and employees within an assigned department.'
    ),
    (
        'EMPLOYEE',
        'Standard employee access to permitted workforce information.'
    )
ON CONFLICT (name) DO NOTHING;
