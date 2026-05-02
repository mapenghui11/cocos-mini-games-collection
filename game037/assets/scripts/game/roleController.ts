import { _decorator, Animation, Button, Collider2D, Component, Contact2DType, director, ERigidBody2DType, find, instantiate, IPhysics2DContact, Label, math, Node, Prefab, RigidBody2D, sys, Tween, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('roleController')
export class roleController extends Component {
    // 角色移动的速度
    speed: number = 200;

    ballNum: number = 0;

    high: number = 0;

    isGameOver: boolean = false

    killEnemyProbability: number = 2

    @property(Prefab)
    skill: Prefab = null;

    @property(Node)
    rope: Node = null;

    @property(Node)
    allBg: Node = null;

    @property(Node)
    settlementBg: Node = null;

    @property(Label)
    showHighLabel: Label = null;

    @property(Label)
    finalHighLabel: Label = null;

    @property(Label)
    finalBallLabel: Label = null;

    @property(Button)
    attackLeft: Button = null;
    @property(Button)
    attackRight: Button = null;

    onLoad() {
        let speedPoint = sys.localStorage.getItem('game037-speedPoint')

        let addSpeed = (parseInt(speedPoint) - 100) * 1.5
        this.speed = this.speed + addSpeed

        console.log(`当前移速值：${speedPoint}, 移速：${this.speed}`)
    }

    start() {
        let rigidBody = this.node.getComponent(RigidBody2D)
        let ropeRigidBody = this.rope.getComponent(RigidBody2D)

        director.on('roleMove', (pos: Vec2) => {
            if (this.node) {
                let targetPos = new Vec3(pos.x - 320, pos.y - 550, 0)
                let distance = Vec3.distance(targetPos, this.node.position)

                let tween = new Tween(this.node);

                tween.to(distance / this.speed, { position: targetPos }, {
                    onStart: () => {
                        rigidBody.enabled = false
                        ropeRigidBody.enabled = false
                    }, onComplete: () => {
                        rigidBody.enabled = true
                        ropeRigidBody.enabled = true
                    }
                })
                tween.start();
            }
        })

        let collider = this.node.getComponent(Collider2D)
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)

        this.schedule(this.updateHighLabel, 0.5)
    }

    updateHighLabel() {
        this.high = -Math.ceil(this.allBg.position.y / 100);
        this.showHighLabel.string = `${this.high}`;
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 2 || box_collier.tag === 5) {
            this.isGameOver = true
            this.gameOver()
        } else if (box_collier.tag === 4) {
            this.scheduleOnce(() => {
                if (box_collier.node) {
                    box_collier.node.destroy()
                    this.ballNum++
                }
            })
        }
    }

    update(deltaTime: number) {
        let rolePos = this.node.position
        this.rope.position = rolePos

        if (this.node.position.y < -600 && !this.isGameOver) {
            this.isGameOver = true
            this.gameOver()
        }
    }

    attackButton() {
        if (!this.isGameOver) {
            this.attackLeft.interactable = false
            let animation = this.node.getComponent(Animation)
            animation.play("roleAttack")
            animation.on(Animation.EventType.PLAY, () => {
                this.node.setScale(0.7, 0.7)
                let skill = instantiate(this.skill)
                skill.setParent(find('Canvas'));
                skill.setPosition(this.node.position.x, this.node.position.y)

            }, this)
            animation.on(Animation.EventType.FINISHED, () => {
                this.node.setScale(0.7, 0.7)
                animation.play('roleMove')
                this.attackLeft.interactable = true
            }, this);
        }
    }

    attackLeftButton() {
        if (!this.isGameOver) {
            this.attackRight.interactable = false
            let animation = this.node.getComponent(Animation)
            animation.play("roleAttack")
            animation.on(Animation.EventType.PLAY, () => {
                this.node.setScale(-0.7, 0.7)
                let skill = instantiate(this.skill)
                skill.setParent(find('Canvas'));
                skill.setPosition(this.node.position.x, this.node.position.y)
            }, this)
            animation.on(Animation.EventType.FINISHED, () => {
                this.node.setScale(0.7, 0.7)
                animation.play('roleMove')
                this.attackRight.interactable = true
            }, this);
        }
    }

    gameOver() {
        this.unschedule(this.updateHighLabel)
        director.emit('isGameOver')

        this.finalHighLabel.string = `${this.high}`
        this.finalBallLabel.string = `${this.ballNum}`

        let ballNum = sys.localStorage.getItem("game037-ballNum")
        sys.localStorage.setItem("game037-ballNum", parseInt(ballNum) + this.ballNum)

        this.settlementBg.active = true
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    replay() {
        director.loadScene('game')
    }
    return() {
        director.loadScene('mainPage')
    }
}

