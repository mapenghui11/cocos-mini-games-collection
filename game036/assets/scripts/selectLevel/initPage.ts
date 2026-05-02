import { _decorator, Button, Component, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('initPage')
export class initPage extends Component {

    @property(Label)
    ballNumLabel: Label = null;

    @property(Node)
    allLevel: Node = null;

    onLoad() {
    }

    start() {
        
        let ballNumber = sys.localStorage.getItem("game036-ballNum")

        if (ballNumber === null) {
            ballNumber = sys.localStorage.setItem("game036-ballNum", 0)
            ballNumber = sys.localStorage.getItem("game036-ballNum")
        }
        this.ballNumLabel.string = ballNumber

        let unlockLevel = sys.localStorage.getItem("game036-unlockLevel")

        console.log(unlockLevel)

        unlockLevel = JSON.parse(unlockLevel)

        if (unlockLevel === null) {
            unlockLevel = [1]
            sys.localStorage.setItem("game036-unlockLevel", JSON.stringify(unlockLevel))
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

