import { _decorator, Animation, Component, director, find, instantiate, Label, Prefab, RigidBody2D, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enemyManager')
export class enemyManager extends Component {

    @property(Prefab)
    enemy: Prefab = null;

    @property(Label)
    killNumLabel: Label = null;

    @property(Label)
    goldNumLabel: Label = null;

    @property(Label)
    curScore: Label = null;

    @property(Label)
    highestScoreLabel: Label = null;

    killNum: number = 0;

    goldNum: number = 0;

    highestScore: number = 0

    start() {
        this.createEnemy()
        this.highestScore = sys.localStorage.getItem('game012-highestScore')

        if (this.highestScore === null) {
            this.highestScore = 0
            sys.localStorage.setItem('game012-highestScore', 0)
        }

        console.log('highestScore', this.highestScore)

        this.highestScoreLabel.string = this.highestScore.toString()
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    createEnemy() {
        let enemy = instantiate(this.enemy);

        enemy.setParent(find('Canvas'));

        enemy.setSiblingIndex(3);

        enemy.setScale(-1, 1)

        let randomY = this.getRandom(-260, 500)

        enemy.setPosition(300, randomY)

        director.on('enemyDie', () => {
            if (!enemy.isValid) {
                return;
            }
            this.scheduleOnce(() => {
                if (enemy.isValid) {
                    enemy.destroy();
                    this.createEnemy();
                }
            }, 0);

            this.killNum ++
            this.goldNum += 10
            this.killNumLabel.string = this.killNum.toString()
            this.curScore.string = this.killNum.toString()
            this.goldNumLabel.string = this.goldNum.toString()

            if (this.killNum > this.highestScore) {
                sys.localStorage.setItem('game012-highestScore', this.killNum)
                this.highestScoreLabel.string = this.killNum.toString()
            }

        }, this)
    }
}


