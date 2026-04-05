import { useContext } from "react";
import Button from "../../../components/ui/Button";
import InputField from "../../../components/ui/input-field";
import Modal from "../../../components/ui/modal";
import TextArea from "../../../components/ui/textarea";
import { BASE_URL } from "../../login/login";
import type { Note } from "./note";
import NoteModalHeader from "./note-modal-header";
import { AuthContext } from "../../../context/auth/auth-context";

interface AddNoteModalProps {
  onClose: () => void;
  isOpen: boolean;
  existingNote: Note;
}

const EditModal = ({ onClose, isOpen, existingNote }: AddNoteModalProps) => {

  const authContext = useContext(AuthContext);

  const handleSubmit =async(event:React.FormEvent)=>{
    event.preventDefault();

    const noteId = existingNote.id;
    const token = authContext?.getToken();

    const formData = new FormData(event.target as HTMLFormElement);
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

     try {
          const response = await fetch(`${BASE_URL}/notes/${noteId}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ title, content }),
          });

          window.location.reload();
    
          if (!response.ok) {
            throw new Error("Failed to add note");
          }
    
          const data = await response.json();
          console.log("Note updated successfully:", data);
          onClose();
        } catch (error) {
          console.error("Error updating note:", error);
        }

  }

  return (
    <Modal onClose={onClose} isOpen={isOpen} className="flex justify-center items-center">
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-xl bg-white rounded-2xl flex flex-col">
        <NoteModalHeader title="View / Edit a note" onClose={onClose} />
        <form onSubmit={handleSubmit} className="flex flex-col gap-8 p-6">
          <InputField
            required
            label="Title"
            id="title"
            defaultValue={existingNote.title}
            name="title"
            placeholder="Enter note title"
            className="w-full"
          />
          <TextArea
            required
            label="Content"
            defaultValue={existingNote.content}
            id="content"
            name="content"
            placeholder="Enter note content"
            className="w-full whitespace-pre-wrap"
          />
          <div className="mt-4">
            <Button type="submit" variant="primary" className="w-full">
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default EditModal;
