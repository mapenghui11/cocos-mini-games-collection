import { _decorator, Button, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    @property(Node)
    allLevel: Node = null;

    start() {
        let unlockLevel = sys.localStorage.getItem("game049-unlockLevel")

        console.log(unlockLevel)

        unlockLevel = JSON.parse(unlockLevel)

        if (unlockLevel === null) {
            unlockLevel = [1]
            sys.localStorage.setItem("game049-unlockLevel", JSON.stringify(unlockLevel))
        }

        for (let i = 5; i > 0; i--) {
            if (unlockLevel.includes(i)) {
                for (let j = 2; j < i+1; j++) {
                    let levelButton = this.allLevel.getChildByName(`level${j}`)
                    levelButton.getComponent(Button).interactable = true
                }
                break
            }
        }
    }

    backButton() {
        director.loadScene('mainPage')
    }

    game1() {
        director.loadScene('game1')
        sys.localStorage.setItem('game049-curLevel', 1)
    }

    game2() {
        director.loadScene('game2')
        sys.localStorage.setItem('game049-curLevel', 2)
    }

    game3() {
        director.loadScene('game3')
        sys.localStorage.setItem('game049-curLevel', 3)
    }

    game4() {
        director.loadScene('game4')
        sys.localStorage.setItem('game049-curLevel', 4)
    }

    game5() {
        director.loadScene('game5')
        sys.localStorage.setItem('game049-curLevel', 5)
    }
}

