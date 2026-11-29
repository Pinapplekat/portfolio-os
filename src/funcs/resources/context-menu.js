export class ContextMenu{
    constructor(content, location){
        this.content = content
        this.position = location

        this.beginMenu(this.position)
    }

    beginMenu(position){
        const contextMenuDiv = document.getElementById("contextMenu").content.cloneNode(true).children[0]
        console.log("Cloning context menu template")
        contextMenuDiv.style.top = position.y
        contextMenuDiv.style.left = position.x
        document.body.appendChild(contextMenuDiv)
    }
}