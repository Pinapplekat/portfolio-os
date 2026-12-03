import { focus } from "./action-bar/system-action-handler.js"

export class ContextMenu{
    constructor(content, location, id){
        this.content = content
        this.position = location
        this.id = id

        this.beginMenu(this.position)
        this.buildMenu(this.content)
    }

    buildMenu(data){
        const menuBody = this.div.querySelector('.context-menu')

        menuBody.innerHTML = ''
        for(let i = 0; i < data.contextContent.length; i++){
            let sectionDiv = document.createElement('div')
            sectionDiv.className = "context-menu-section"

            for(let k = 0; k < data.contextContent[i].length; k++){
                let singleItem = data.contextContent[i]
                let itemDiv = document.createElement('div')
                itemDiv.classList.add("item")
                itemDiv.classList.add("context-menu-item")
                itemDiv.innerText = singleItem[0].displayName
                sectionDiv.appendChild(itemDiv)
            }
            menuBody.appendChild(sectionDiv)

            let sectionBreak = document.createElement("div")
            sectionBreak.className = "context-menu-break"

            if(i < data.contextContent.length-1) menuBody.appendChild(sectionBreak)
        }
    }

    beginMenu(position){
        const contextMenuDiv = document.getElementById("contextMenu").content.cloneNode(true).children[0]
        this.div = contextMenuDiv
        contextMenuDiv.querySelector('.context-menu').style.top = position.y
        contextMenuDiv.querySelector('.context-menu').style.left = position.x
        
        contextMenuDiv.querySelector('.context-menu-closing-trigger').onclick = () => {
            focus(null)
        }
        document.body.appendChild(contextMenuDiv)
    }
}