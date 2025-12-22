import { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

interface DebtorFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (debtor: { fullname: string; phone_number: string; total_debt: number }) => void;
}

function DebtorForm({ isOpen, onClose, onSubmit }: DebtorFormProps) {
    const [fullname, setFullname] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [error, setError] = useState("");

    const validatePhoneNumber = (phone: string) => {
        return /^\+998 \d{2} \d{3} \d{2} \d{2}$/.test(phone);
    };

    const handleSubmit = () => {
        if (!validatePhoneNumber(phoneNumber)) {
            setError("Phone number must be in the format +998 ** *** ** **");
            return;
        }

        onSubmit({
            fullname,
            phone_number: phoneNumber,
            total_debt: 0,
        });

        setFullname("");
        setPhoneNumber("");
        setError("");
    };

    return (
        <Modal show={isOpen} onHide={onClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>Create Debtor</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Full Name</Form.Label>
                        <Form.Control
                            value={fullname}
                            onChange={(e) => setFullname(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Phone Number</Form.Label>
                        <Form.Control
                            placeholder="+998 ** *** ** **"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                        />
                        {error && <Form.Text className="text-danger">{error}</Form.Text>}
                    </Form.Group>
                </Form>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={onClose}>
                    Cancel
                </Button>
                <Button variant="primary" onClick={handleSubmit}>
                    Create
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default DebtorForm;