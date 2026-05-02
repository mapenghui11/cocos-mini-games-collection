import { _decorator, Button, Component, director, Label, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    curNumArray: Array<number> = []

    curNum: number = 1

    isGameOver: boolean = false

    isAllowJump: boolean = false

    start() {
        director.on("createRandomNum", (curNumArray) => {
            this.curNumArray = curNumArray
            this.curNum = 1
        }, this)

        director.on('isMapsMove', (result: boolean) => {
            this.isGameOver = result
        }, this)  
    }
    
    buttonOnClick(index: number) {
        if (this.isGameOver) {
            return
        }
        if (index === this.curNumArray[this.curNum - 1]) {
            let button = director.getScene().getChildByPath(`Canvas/allNumContainer/number${this.curNum}`)
            button.getComponent(Button).interactable = false
            if (this.curNum === this.curNumArray.length) {
                this.isAllowJump = true
                return
            }
            this.curNum += 1
        }
    }

    jumpButton() {
        if (this.isAllowJump && !this.isGameOver) {
            this.isAllowJump = false
            director.emit('roleJump')
        }
    }

    button1() {
        this.buttonOnClick(1)
    }

    button2() {
        this.buttonOnClick(2)
    }

    button3() {
        this.buttonOnClick(3)
    }

    backButton() {
        director.loadScene('mainPage')
    }

}

