import { useEffect, useState } from "react";
import {
  List,
  Button,
  Input,
  Typography,
  Spin,
  message,
  Modal,
  Form,
  Dropdown,
} from "antd";
import { PlusOutlined, MoreOutlined } from "@ant-design/icons";
import {
  fetchNotebooks,
  createNotebook,
  updateNotebook,
  deleteNotebook,
  Notebook,
} from "../api/notebooks";

const { Text } = Typography;

interface Props {
  onSelect: (id: string) => void;
  selectedId: string | null;
}

export default function NotebookList({ onSelect, selectedId }: Props) {
  const [notebooks, setNotebooks] = useState<Notebook[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isModalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Notebook | null>(null);
  const [form] = Form.useForm();

  // Load all notebooks
  async function load() {
    try {
      setLoading(true);
      setNotebooks(await fetchNotebooks());
    } catch {
      message.error("Failed to load notebooks");
    } finally {
      setLoading(false);
    }
  }

  // Create new notebook
  async function handleCreate(values: { name: string; description?: string }) {
    try {
      const nb = await createNotebook(values);
      setNotebooks([nb, ...notebooks]);
      message.success("Notebook created!");
    } catch {
      message.error("Failed to create notebook");
    }
  }

  // Update existing notebook
  async function handleUpdate(values: { name: string; description?: string }) {
    if (!editing) return;
    try {
      const nb = await updateNotebook(editing.id, values);
      setNotebooks(notebooks.map(n => (n.id === nb.id ? nb : n)));
      message.success("Notebook updated!");
    } catch {
      message.error("Failed to update notebook");
    } finally {
      setEditing(null);
    }
  }

  // Delete notebook
  async function handleDelete(id: string) {
    try {
      await deleteNotebook(id);
      setNotebooks(notebooks.filter(n => n.id !== id));
      message.success("Notebook deleted!");
    } catch {
      message.error("Failed to delete notebook");
    }
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = notebooks.filter(n =>
    n.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Input.Search
        placeholder="Search notebooks"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ marginBottom: "1rem" }}
      />

      <Button
        type="primary"
        block
        icon={<PlusOutlined />}
        style={{ marginBottom: "1rem" }}
        onClick={() => {
          setEditing(null);
          form.resetFields();
          setModalOpen(true);
        }}
      >
        New Notebook
      </Button>

      {loading ? (
        <Spin />
      ) : (
        <List
          dataSource={filtered}
          renderItem={nb => (
            <List.Item
              onClick={() => onSelect(nb.id)}
              style={{
                cursor: "pointer",
                background: selectedId === nb.id ? "#e6f4ff" : "transparent",
                borderRadius: 6,
                padding: 8,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <Text strong>{nb.name}</Text>
                {nb.description && (
                  <div style={{ fontSize: "0.85rem", color: "#666" }}>
                    {nb.description}
                  </div>
                )}
              </div>

              <Dropdown
                menu={{
                  items: [
                    {
                      key: "edit",
                      label: "Edit",
                      onClick: () => {
                        setEditing(nb);
                        form.setFieldsValue(nb);
                        setModalOpen(true);
                      },
                    },
                    {
                      key: "delete",
                      label: "Delete",
                      danger: true,
                      onClick: () =>
                        Modal.confirm({
                          title: "Delete Notebook?",
                          content: "This action cannot be undone.",
                          okText: "Delete",
                          okButtonProps: { danger: true },
                          onOk: () => handleDelete(nb.id),
                        }),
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

      {/* Create/Edit Notebook Modal */}
      <Modal
        title={editing ? "Edit Notebook" : "Create Notebook"}
        open={isModalOpen}
        onCancel={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onOk={() => {
          form
            .validateFields()
            .then(values => {
              editing ? handleUpdate(values) : handleCreate(values);
              form.resetFields();
              setModalOpen(false);
            })
            .catch(() => {});
        }}
        okText={editing ? "Update" : "Create"}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Notebook name is required" }]}
          >
            <Input placeholder="e.g. Work Projects" />
          </Form.Item>
          <Form.Item label="Description" name="description">
            <Input.TextArea placeholder="Optional description" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
