import { _decorator, Button, Component, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('initPage')
export class initPage extends Component {
    
    @property(Label)
    coinNumLabel: Label = null;

    @property(Node)
    allLevel: Node = null;

    onLoad() {
        // sys.localStorage.clear()
        // sys.localStorage.setItem('game040-coinNum', 1000)
    }

    start() {
        
        let coinNumber = sys.localStorage.getItem("game040-coinNum")

        if (coinNumber === null) {
            coinNumber = sys.localStorage.setItem("game040-coinNum", 0)
            coinNumber = sys.localStorage.getItem("game040-coinNum")
        }
        this.coinNumLabel.string = coinNumber

        let unlockLevel = sys.localStorage.getItem("game040-unlockLevel")

        console.log(unlockLevel)

        unlockLevel = JSON.parse(unlockLevel)

        if (unlockLevel === null) {
            unlockLevel = [1]
            sys.localStorage.setItem("game040-unlockLevel", JSON.stringify(unlockLevel))
        }

        for (let i = 5; i > 0; i--) {
            if (unlockLevel.includes(i)) {
                for (let j = 1; j < i+1; j++) {
                    let levelButton = this.allLevel.getChildByName(`level${j}`)
                    levelButton.getComponent(Button).interactable = true
                }
                break
            }
        }
    }

    update(deltaTime: number) {
        
    }
}

