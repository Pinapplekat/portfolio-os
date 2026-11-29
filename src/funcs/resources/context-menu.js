export class ContextMenu{
    constructor(content, location){
        this.content = content
        this.position = location
    }

    beginMenu(){
        const contextMenuDiv = document.getElementById("contextMenu").content.cloneNode(true).children[0]
        console.log(contextMenuDiv)
    }
}