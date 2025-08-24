const myContacts = {
  contacts: [
    {
      name: "Taylor",
      phoneNumber: +1134738009,
      email: "taylor04173@gmail.com",
    },
    {
      name: "Serena",
      phoneNumber: +113408769,
      email: "serena77will@gmail.com",
    },
    {
      name: "Casper",
      phoneNumber: +11340453324,
      email: "ruudcasper3352@gmail.com",
    },
    {
      name: "Nick",
      phoneNumber: +1156758769,
      email: "nick33000@gmail.com",
    },
  ],
};

const findContactByName = (name) =>
  myContacts.contacts.find(
    (contact) => contact.name.toLowerCase() === name.toLowerCase()
  );
console.log(findContactByName("Serena"));

const addContact = (name, phoneNumber, email) => {
  const newContact = { name, phoneNumber, email };
  myContacts.contacts.push(newContact);
};
console.log(myContacts.contacts);
addContact("Cristiano", +1012283643, "cristianorj7@gmail.com");
