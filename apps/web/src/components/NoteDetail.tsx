import { useEffect, useState } from "react";
import { Input, Spin, message, Typography, Tag } from "antd";
import MDEditor from "@uiw/react-md-editor";
import { Note, fetchNote, updateNote } from "../api/notes";

const { Text } = Typography;

function debounce<T extends (...args: any[]) => void>(fn: T, delay: number) {
  let timer: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

interface Props {
  noteId: string | null;
}

export default function NoteDetail({ noteId }: Props) {
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  const saveNote = debounce(async (id: string, changes: Partial<Note>) => {
    try {
      setSaving(true);
      const updated = await updateNote(id, { ...note, ...changes });
      setNote(updated);
    } catch {
      message.error("Failed to save note");
    } finally {
      setSaving(false);
    }
  }, 700);

  async function load() {
    if (!noteId) return;
    try {
      setLoading(true);
      const n = await fetchNote(noteId);
      setNote(n);
      setTitle(n.title);
      setContent(n.content);
    } catch {
      message.error("Failed to load note");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [noteId]);

  if (!noteId) {
    return <div style={{ padding: "2rem" }}>Select a note to view</div>;
  }

  if (loading) return <Spin />;

  return (
    <div style={{ padding: "1.5rem" }}>
      {/* Toolbar */}
      <div style={{ marginBottom: "1rem", display: "flex", gap: "1rem" }}>
        <Text strong>B</Text>
        <Text italic>I</Text>
        <Text underline>H</Text>
        <Text code>{"</>"}</Text>
        <div style={{ marginLeft: "auto", color: saving ? "orange" : "green" }}>
          {saving ? "Saving…" : "Synced"}
        </div>
      </div>

      {/* Title */}
      <Input
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          if (note) saveNote(note.id, { title: e.target.value });
        }}
        placeholder="Note title"
        style={{ marginBottom: "1rem", fontSize: "1.5rem" }}
      />

      {/* Content */}
      <MDEditor
        value={content}
        onChange={(val) => {
          setContent(val || "");
          if (note) saveNote(note.id, { content: val || "" });
        }}
        height={400}
      />

      {/* Tags (placeholder for now) */}
      <div style={{ marginTop: "1rem" }}>
        <Tag color="blue">react</Tag>
        <Tag color="green">offline</Tag>
      </div>
    </div>
  );
}
