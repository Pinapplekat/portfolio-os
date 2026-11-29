import { ContextMenu } from "../context-menu.js"

function beginProcess(appID){
    console.log("Would start process: "+appID)
}

export const systemActions = [
    {
        id: "system-profile",
        display: {
            type: "img",
            content: "/src/images/profile-main.jpg"
        },
        contextContent: [
            [
                {
                    displayName: "About This Person",
                    displayImageURL: null,
                    action: beginProcess("system-about")
                }
            ],
            [
                {
                    displayName: "System Settings",
                    displayImageURL: null,
                    action: beginProcess("system-settings")
                }
            ]
        ]
        
    },
    {
        id: "system-process-focused",
        display: {
            type: "text",
            content: "Elijah Ryerson"
        },
        contextContent: [
            [
                {
                    displayName: "About ...",
                    displayImageURL: null,
                    action: beginProcess("")
                }
            ]
        ]
        
    }
]

export function initSystenActionListeners(){
    const systemActionButtons = document.querySelector('.system-actions').querySelectorAll('.item')
    console.log(systemActionButtons)
    for(let i = 0; i <= systemActionButtons.length-1; i++){
        console.log(systemActionButtons[i])
        systemActionButtons[i].onclick = () => {
            const menu = new ContextMenu(null, {x: 0, y:0})
            menu.beginMenu()
        }
    }
}