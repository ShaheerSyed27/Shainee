export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: Record<string, never>;
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      member_role: "owner" | "member";
      shift_source: "manual" | "csv" | "template";
      notification_type: "weeklyReminder" | "freeSlotAlert";
    };
  };
};
