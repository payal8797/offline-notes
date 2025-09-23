import { Layout, Button, Divider, List, Tag, Typography } from "antd";
import {
  BookOutlined,
  PushpinOutlined,
  InboxOutlined,
  DeleteOutlined,
  TagOutlined,
  UserOutlined,
  LogoutOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import NotebookList from "./NotebookList";

const { Sider } = Layout;
const { Text } = Typography;

interface Props {
  onSelectNotebook: (id: string) => void;
  selectedNotebook: string | null;
}

export default function Sidebar({ onSelectNotebook, selectedNotebook }: Props) {
  return (
    <Sider width={260} theme="light" style={{ padding: "1rem" }}>

      {/* New Notebook handled inside NotebookList */}
      <Divider plain>NOTEBOOKS</Divider>
      <NotebookList onSelect={onSelectNotebook} selectedId={selectedNotebook} />

    
    </Sider>
  );
}
