import { useEffect, useState } from "react";
import { Layout, Input, Button, List, Typography, Spin, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { Note, fetchNotes, createNote } from "../api/notes";

const { Sider } = Layout;
const { Text } = Typography;

interface Props {
  notebookId: string;
  onSelect: (note: Note) => void;
  selectedNoteId: string | null;
}

export default function NotesList({ notebookId, onSelect, selectedNoteId }: Props) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      setLoading(true);
      setNotes(await fetchNotes(notebookId));
    } catch {
      message.error("Failed to load notes");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate() {
    try {
      const note = await createNote(notebookId, { title: "Untitled", content: "" });
      setNotes([note, ...notes]);
      onSelect(note);
    } catch {
      message.error("Failed to create note");
    }
  }

  useEffect(() => {
    if (notebookId) load();
  }, [notebookId]);

  return (
    <Sider width={320} theme="light" style={{ padding: "1rem" }}>
      {/* Search + New Note */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
        <Input.Search placeholder="Search notes..." style={{ width: "70%" }} />
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          New Note
        </Button>
      </div>

      {loading ? (
        <Spin />
      ) : (
        <List
          dataSource={notes}
          renderItem={(item) => (
            <List.Item
              onClick={() => onSelect(item)}
              style={{
                cursor: "pointer",
                background: selectedNoteId === item.id ? "#e6f4ff" : "transparent",
                borderRadius: 6,
                padding: "12px 8px",
              }}
            >
              <div>
                <Text strong>{item.title}</Text>
                <div style={{ fontSize: "0.85rem", color: "#666" }}>
                  {item.content?.slice(0, 40) || "Empty note"}
                </div>
                <div style={{ fontSize: "0.75rem", color: "#aaa" }}>{item.createdAt}</div>
              </div>
            </List.Item>
          )}
        />
      )}
    </Sider>
  );
}
