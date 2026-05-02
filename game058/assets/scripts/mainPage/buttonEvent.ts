import { _decorator, Component, director, Node, Tween, v3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    @property(Node)
    popup: Node = null;

    isTweening: boolean = false

    challengMode() {
        if (this.isTweening === false) {
            this.popup.setPosition(-500, 0)

            let tween = new Tween(this.popup)
            tween.to(0.2, { position: v3(0, 0) }, { easing: 'sineInOut', onStart: () => {
                this.isTweening = true
            }})
            .delay(1) 
            .to(0.2, { position: v3(500 ,0) }, { easing: 'sineInOut', onComplete: () => {
                this.isTweening = false
            }}) 
            .start(); 
        }
    }

    startGame() {
        director.loadScene('selectLevel')
    }

    buyCoin() {
        director.loadScene('buyCoin')
    }

    buyRole() {
        director.loadScene('buyRole')
    }
}

