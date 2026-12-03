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

export function focus(actionItem){
    const systemActionButtons = document.querySelector('.system-actions').querySelectorAll('.item')
    for(let i = 0; i <= systemActionButtons.length-1; i++){
        systemActionButtons[i].classList.remove('active')
    }
    if(actionItem) actionItem.classList.add('active')
    if(document.querySelector('.context-container')) document.querySelector('.context-container').remove()
}

export function initSystenActionListeners(){
    const systemActionButtons = document.querySelector('.system-actions').querySelectorAll('.item')
    for(let i = 0; i <= systemActionButtons.length-1; i++){
        systemActionButtons[i].onclick = () => {
            focus(systemActionButtons[i])
            const menu = new ContextMenu(systemActions.find(action => action.id === systemActionButtons[i].dataset.id), {x: systemActionButtons[i].getBoundingClientRect().left+"px", y: systemActionButtons[i].getBoundingClientRect().top + systemActionButtons[i].getBoundingClientRect().height+8+"px"})
        }
    }
}