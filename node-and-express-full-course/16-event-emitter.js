import EventEmitter from "events";
const customEmitter = new EventEmitter();

// We can have multiple functions that can listen for the same event and perform the different logic.

// first we want to listen for all the events before we emit it  --> doesn't make sense to add a listener after emitting.

customEmitter.on("response", (name, id) => {
    // We can pass our own data as well, even if we don't use them, in the listener, nothing breaks
  console.log(`data recieved ${name} ${id}`);
});
customEmitter.on("response", () => {
  console.log(`some other logic`);
});

customEmitter.emit("response", "john", "34");

// We will almost never write our own event but they are the core building blocks of NodeJS.