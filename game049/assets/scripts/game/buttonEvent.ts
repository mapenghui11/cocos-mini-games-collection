import { _decorator, Button, Component, director, Node, RigidBody2D, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {
    start() {

    }

    update(deltaTime: number) {

    }

    upButton() {
        director.emit('roleMove', 1)
    }

    leftButton() {
        director.emit('roleMove', 2)
    }

    rightButton() {
        director.emit('roleMove', 3)
    }

    reviveButton() {
        let diamondNum = sys.localStorage.getItem('game049-diamondNum')
        let skillNumber = sys.localStorage.getItem(`game049-skill5Num`)

        if (skillNumber > 0 ) {
            director.emit('reviveSuccess')
            sys.localStorage.setItem(`game049-skill5Num`, parseInt(skillNumber) - 1)
        } else if (parseInt(diamondNum) >= 10) {
            director.emit('reviveSuccess')
            sys.localStorage.setItem('game049-diamondNum', parseInt(diamondNum) - 10)
        } else {
            let reviveFailPopup = director.getScene().getChildByPath('Canvas/reviveFail')
            reviveFailPopup.active = true
            this.scheduleOnce(() => {
                reviveFailPopup.active = false
            }, 1)
        }
    }

    reviveBackButton() {
        director.getScene().getChildByPath('Canvas/revive').active = false
        director.getScene().getChildByPath('Canvas/fail').active = true
    }

    backButton() {
        director.loadScene('selectLevel')
    }
}

