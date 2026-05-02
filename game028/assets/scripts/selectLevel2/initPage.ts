import { _decorator, BufferAsset, Button, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('initPage')
export class initPage extends Component {

    @property(Label)
    starNumLabel: Label = null;

    @property(Node)
    allLevel: Node = null;

    onLoad() {
    }

    start() {
        let starNumber = sys.localStorage.getItem("game028-starNum")
        this.starNumLabel.string = starNumber

        let unlockLevel = sys.localStorage.getItem("game028-unlockLevel")
        let allLevelScore = sys.localStorage.getItem("game028-allLevelScore")

        unlockLevel = JSON.parse(unlockLevel)
        allLevelScore = JSON.parse(allLevelScore)

        if (unlockLevel === null) {
            unlockLevel = ['1']
            sys.localStorage.setItem("game028-unlockLevel", JSON.stringify(unlockLevel))
        }
        if (allLevelScore === null) {
            allLevelScore = [0,0,0,0,0]
            sys.localStorage.setItem("game028-allLevelScore", JSON.stringify(allLevelScore))
        }

        for (let i = 5; i > 0; i--) {
            if (unlockLevel.includes(`${i}`)) {
                for (let j = 1; j < i+1; j++) {
                    let levelButton = this.allLevel.getChildByName(`level${j}`)
                    let allStar = this.allLevel.getChildByPath(`level${j}/allStar`)
                    levelButton.getComponent(Button).interactable = true
                    allStar.active = true
                    let levelScore = allLevelScore[j-1]
                    console.log(allLevelScore)
                    for (let k = 1; k < levelScore + 1; k++) {
                        let star = allStar.getChildByName(`star${k}`)
                        star.getComponent(Button).interactable = true
                    }
                }
                break
            }
        }
    }

    update(deltaTime: number) {
        
    }
}

