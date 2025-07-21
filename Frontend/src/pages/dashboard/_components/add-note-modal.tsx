import { useContext } from "react";
import Button from "../../../components/ui/Button";
import InputField from "../../../components/ui/input-field";
import Modal from "../../../components/ui/modal";
import TextArea from "../../../components/ui/textarea";
import NoteModalHeader from "./note-modal-header";
import { AuthContext } from "../../../context/auth/auth-context";
import { BASE_URL } from "../../login/login";

interface AddNoteModalProps {
  onClose: () => void;
  isOpen: boolean;
}

const AddNoteModal = ({ onClose, isOpen }: AddNoteModalProps) => {
  const authContext = useContext(AuthContext);

  const token = authContext?.getToken();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    try {
      const response = await fetch(`${BASE_URL}/notes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, content }),
      });

      if (!response.ok) {
        throw new Error("Failed to add note");
      }

      const data = await response.json();
      console.log("Note added successfully:", data);
      onClose();
    } catch (error) {
      console.error("Error adding note:", error);
    }
  };
  return (
    <Modal onClose={onClose} isOpen={isOpen} className="flex justify-center items-center">
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-xl bg-white rounded-2xl flex flex-col">
        <NoteModalHeader title="Add a new note" onClose={onClose} />
        <form onSubmit={handleSubmit} className="flex flex-col gap-8 p-6">
          <InputField required label="Title" id="title" name="title" placeholder="Enter note title" className="w-full" />
          <TextArea required label="Content" id="content" name="content" placeholder="Enter note content" className="w-full" />
          <div className="mt-4">
            <Button type="submit" variant="primary" className="w-full">
              Save Note
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default AddNoteModal;
