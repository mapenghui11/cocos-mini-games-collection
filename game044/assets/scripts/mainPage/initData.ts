import { _decorator, Component, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('initData')
export class initData extends Component {

    onLoad() {
        // sys.localStorage.clear()
        // sys.localStorage.setItem('game044-coinNum', 1000)
    }

    start() {
        let coinNum = sys.localStorage.getItem('game044-coinNum')
        if (coinNum === null) {
            sys.localStorage.setItem('game044-coinNum', 0)
        }
        
        let highestScore = sys.localStorage.getItem('game044-highestScore')
        if (highestScore === null) {
            sys.localStorage.setItem('game044-highestScore', 0)
        }
    }

    update(deltaTime: number) {
        
    }
}

