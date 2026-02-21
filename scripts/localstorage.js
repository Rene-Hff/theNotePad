function saveToLocalStorage(){
    localStorage.setItem("notesTitles", JSON.stringify(allNotes.notesTitles));
    localStorage.setItem("notes", JSON.stringify(allNotes.notes));
    
}

function getFromLocalStorage() {
    let myNotesTitles = JSON.parse(localStorage.getItem("notesTitles"));
    let myNotes = JSON.parse(localStorage.getItem("notes"));
    if(myNotesTitles != null){
        allNotes.notesTitles = myNotesTitles;
    }
    if(myNotes != null){
        allNotes.notes = myNotes;
    }
}
