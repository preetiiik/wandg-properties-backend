const Contact = require("../models/Contact");

const createContact = async (req, res) => {
    try {
        const { name, surname, phone, email, comments } = req.body;

        if (!name || !surname || !phone || !email || !comments) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newContact = new Contact({
            name,
            surname,
            phone,
            email,
            comments,
        });

        await newContact.save();

        res.status(201).json({ message: "Contact submitted successfully", contact: newContact });
    } catch (error) {
        console.error("Error creating contact:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json(contacts);
    } catch (error) {
        console.error("Error fetching contacts:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

module.exports = {
    createContact,
    getContacts,
};
