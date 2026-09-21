-- ================================================================
-- ALIF — Audit Log
-- Supabase / PostgreSQL
--
-- Immutable record of privileged administrative actions: who changed
-- what, when, and what the value was before. Required for financial
-- governance (hostel fee changes, fee issuance, payment status) and
-- for institutional accountability on published notices.
-- ================================================================

CREATE TABLE IF NOT EXISTS public.audit_log (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  actor_id    UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  action      TEXT NOT NULL,              -- e.g. 'application.approve'
  entity      TEXT NOT NULL,              -- e.g. 'hostel_applications'
  entity_id   UUID,
  summary     TEXT,                       -- human-readable one-liner
  before      JSONB,
  after       JSONB,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS audit_log_entity_idx  ON public.audit_log (entity, entity_id, created_at DESC);
CREATE INDEX IF NOT EXISTS audit_log_actor_idx   ON public.audit_log (actor_id, created_at DESC);
CREATE INDEX IF NOT EXISTS audit_log_created_idx ON public.audit_log (created_at DESC);

ALTER TABLE public.audit_log ENABLE ROW LEVEL SECURITY;

-- Only admins may read the audit trail.
DROP POLICY IF EXISTS "Admins can read audit log" ON public.audit_log;
CREATE POLICY "Admins can read audit log" ON public.audit_log
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.user_roles ur
      JOIN public.roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid()
        AND r.name IN ('admin', 'super_admin')
    )
  );

-- Entries are written by authenticated admin actions and are never
-- updated or deleted: no UPDATE or DELETE policy exists, so RLS
-- denies both even to the roles that can insert.
DROP POLICY IF EXISTS "Admins can append to audit log" ON public.audit_log;
CREATE POLICY "Admins can append to audit log" ON public.audit_log
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.user_roles ur
      JOIN public.roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid()
        AND r.name IN ('admin', 'super_admin', 'hostel_manager')
    )
  );
