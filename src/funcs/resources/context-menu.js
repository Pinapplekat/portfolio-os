import { focus } from "./action-bar/system-action-handler.js"

export class ContextMenu{
    constructor(content, location){
        this.content = content
        this.position = location

        this.beginMenu(this.position)
    }

    beginMenu(position){
        const contextMenuDiv = document.getElementById("contextMenu").content.cloneNode(true).children[0]
        contextMenuDiv.querySelector('.context-menu').style.top = position.y
        contextMenuDiv.querySelector('.context-menu').style.left = position.x
        
        contextMenuDiv.querySelector('.context-menu-closing-trigger').onclick = () => {
            focus(null)
        }
        document.body.appendChild(contextMenuDiv)
    }
}