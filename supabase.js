import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

export const supabase = createClient(
  "https://weovdazmaxybjjzyfosb.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indlb3ZkYXptYXh5Ympqenlmb3NiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5MTEzMzMsImV4cCI6MjA3OTQ4NzMzM30.071n29xuCw2Pq1IPaudyQ8VSZZhZ3NxxvfImjOdGeoQY"
);
