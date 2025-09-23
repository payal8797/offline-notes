import { useState } from "react";
import { Layout } from "antd";
import Sidebar from "../components/Sidebar";
import NotesList from "../components/NotesList";
import NoteDetail from "../components/NoteDetail";
import { Note } from "../api/notes";

const { Content } = Layout;

export default function Shell() {
  const [selectedNotebook, setSelectedNotebook] = useState<string | null>(null);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  return (
    <Layout style={{ height: "100vh" }}>
      {/* Sidebar */}
      <Sidebar
        onSelectNotebook={(id) => {
          setSelectedNotebook(id);
          setSelectedNote(null);
        }}
        selectedNotebook={selectedNotebook}
      />

      {/* Notes List */}
      {selectedNotebook && (
        <NotesList
          notebookId={selectedNotebook}
          selectedNoteId={selectedNote?.id ?? null}
          onSelect={(note) => setSelectedNote(note)}
        />
      )}

      {/* Note Detail */}
      <Content>
        <NoteDetail noteId={selectedNote?.id ?? null} />
      </Content>
    </Layout>
  );
}
