import { useEffect, useState } from "react";
import {
  Layout,
  Input,
  Button,
  List,
  Typography,
  Spin,
  message,
  Dropdown,
  Modal,
} from "antd";
import {
  PlusOutlined,
  MoreOutlined,
  PushpinOutlined,
  PushpinFilled,
  InboxOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { Note, fetchNotes, createNote, updateNote, deleteNote } from "../api/notes";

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
  const [search, setSearch] = useState("");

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

  async function handleUpdate(id: string, data: Partial<Note>) {
    try {
      const updated = await updateNote(id, data);
      setNotes(notes.map((n) => (n.id === id ? updated : n)));
      message.success("Note updated!");
    } catch {
      message.error("Failed to update note");
    }
  }

  async function handleDelete(id: string) {
    Modal.confirm({
      title: "Delete note permanently?",
      content: "This action cannot be undone.",
      okText: "Delete",
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteNote(id);
          setNotes(notes.filter((n) => n.id !== id));
          message.success("Note deleted!");
        } catch {
          message.error("Failed to delete note");
        }
      },
    });
  }

  useEffect(() => {
    if (notebookId) load();
  }, [notebookId]);

  // Apply search filter
  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Sider width={320} theme="light" style={{ padding: "1rem" }}>
      {/* Search + New Note */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
        <Input.Search
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: "70%", marginRight: "1rem" }}
          allowClear
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          New Note
        </Button>
      </div>

      {loading ? (
        <Spin />
      ) : (
        <List
          dataSource={filteredNotes}
          renderItem={(note) => (
            <List.Item
              onClick={() => onSelect(note)}
              style={{
                cursor: "pointer",
                background: selectedNoteId === note.id ? "#e6f4ff" : "transparent",
                borderRadius: 6,
                padding: "12px 8px",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <div>
                {note.pinned && <PushpinFilled/>}<Text strong>{note.title}</Text>
                <div style={{ fontSize: "0.85rem", color: "#666" }}>
                  {note.content?.slice(0, 40) || "Empty note"}
                </div>
                <div style={{ fontSize: "0.75rem", color: "#aaa" }}>
                  {new Date(note.createdAt).toLocaleString()}
                </div>
              </div>

              {/* Dropdown actions */}
              <Dropdown
                menu={{
                  items: [
                    {
                      key: "pin",
                      icon: note.pinned ? <PushpinFilled /> : <PushpinOutlined />,
                      label: note.pinned ? "Unpin" : "Pin",
                      onClick: () => handleUpdate(note.id, { pinned: !note.pinned }),
                    },
                    {
                      key: "rename",
                      icon: <EditOutlined />,
                      label: "Rename",
                      onClick: () =>
                        Modal.confirm({
                          title: "Rename Note",
                          content: (
                            <Input
                              defaultValue={note.title}
                              onChange={(e) => (note.title = e.target.value)}
                            />
                          ),
                          onOk: () => handleUpdate(note.id, { title: note.title }),
                        }),
                    },
                    {
                      key: "delete",
                      icon: <DeleteOutlined />,
                      danger: true,
                      label: "Delete Permanently",
                      onClick: () => handleDelete(note.id),
                    },
                  ],
                }}
              >
                <MoreOutlined style={{ fontSize: 18, cursor: "pointer" }} />
              </Dropdown>
            </List.Item>
          )}
        />
      )}
    </Sider>
  );
}
