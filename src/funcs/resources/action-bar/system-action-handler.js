function beginProcess(appID){}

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
            ],
            [
                {
                    displayName: "System Settings",
                    displayImageURL: null,
                    action: beginProcess("system-settings")
                }
            ]
        ]
        
    }
]

export function initSystenActionListeners(){
    const systemActionButtons = document.querySelector('.system-actions').querySelectorAll('.item')

    for(i == 0; i < systemActionButtons.length-1; i++){

    }
}