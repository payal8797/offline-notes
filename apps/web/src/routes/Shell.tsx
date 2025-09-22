import { useState } from "react";
import { Layout } from "antd";
import NotebookList from "../components/NotebookList";

const { Sider, Content } = Layout;

export default function Shell() {
  const [selectedNotebook, setSelectedNotebook] = useState<string | null>(null);

  return (
    <Layout style={{ height: "calc(100vh - 64px)" }}>
      <Sider width={300} theme="light" style={{ padding: "1rem" }}>
        <NotebookList
          onSelect={setSelectedNotebook}
          selectedId={selectedNotebook}
        />
      </Sider>
      <Content style={{ padding: "1.5rem" }}>
        {selectedNotebook ? (
          <div>Show notes for notebook {selectedNotebook}</div>
        ) : (
          <div>Select a notebook</div>
        )}
      </Content>
    </Layout>
  );
}
