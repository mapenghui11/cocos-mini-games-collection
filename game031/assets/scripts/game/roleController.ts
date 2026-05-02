import { _decorator, BoxCollider, Collider, Collider2D, Component, Contact2DType, director, find, game, Input, input, instantiate, IPhysics2DContact, Label, macro, Node, Prefab, sys, UITransform, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('roleController')
export class roleController extends Component {

    gameOver: boolean = false

    curGoldCoinNum: number = 0;

    curTouchPos: Vec3 = null;

    // 通关所需时间
    totalTime: number = 60

    // 当前关卡
    curLevel: number = 1;

    attackSpeed: number = 0.2;

    @property(Prefab)
    BulletPrefab: Prefab = null;

    @property(Node)
    canvasSize: Node = null;

    @property(Label)
    goldNumLabel: Label = null;

    @property(Node)
    settlementBg: Node = null;

    @property(Label)
    countdownLabel: Label = null;

    onLoad() {
        this.curLevel = parseInt(sys.localStorage.getItem("game031-curLevel"))
        for (let i = 1; i < 5; i++) {
            if (this.curLevel === i) {
                this.totalTime = i * 60
                this.countdownLabel.string = `${this.totalTime}`
            }
        }

        let skill1Index = parseInt(sys.localStorage.getItem(`game031-skill1Index`))
        this.attackSpeed -= skill1Index * 0.015
        console.log('skill1:', skill1Index, this.attackSpeed)
    }

    start() {

        input.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)

        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        this.schedule(() => {
            if (!this.gameOver) {
                let currentPos = this.node.position;

                let bullet = instantiate(this.BulletPrefab);
                bullet.setSiblingIndex(3)
                bullet.setParent(find('Canvas'));
                bullet.setPosition(currentPos.x, currentPos.y + 120);
            }
        }, this.attackSpeed, macro.REPEAT_FOREVER, 0);

        this.schedule(this.updateCountdown, 1);
    }

    updateCountdown() {
        this.totalTime--;

        if (this.totalTime <= 0) {
            this.unschedule(this.updateCountdown); 
            this.onCountdownEnd(); 
        }
        this.countdownLabel.string = `${this.totalTime}`;
    }

    onCountdownEnd() {
        this.gameOver = true
        director.emit('gameOver')
        this.settlementBg.active = true
        this.settlementBg.getChildByName('success').active = true
        input.off(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)

        // 设置金币数量
        let goldNum = sys.localStorage.getItem('game031-goldNum')
        sys.localStorage.setItem('game031-goldNum', `${parseInt(goldNum) + this.curGoldCoinNum}`)
        // 设置角色等级
        if (this.curLevel < 5) {
            sys.localStorage.setItem('game031-curLevel', `${this.curLevel + 1}`)
        }
    }

    onTouchMove(event) {
        let touchPos = event.getUILocation();
        this.curTouchPos = this.canvasSize.getComponent(UITransform).convertToNodeSpaceAR(new Vec3(touchPos.x, touchPos.y, 0));
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 444) {
            this.schedule(() => {
                if (box_collier.node) {
                    box_collier.node.destroy()
                    this.curGoldCoinNum ++
                    this.goldNumLabel.string = `${this.curGoldCoinNum}`
            }}, 0)
        } else if (box_collier.tag === 222) {
            if (!this.gameOver) {
                this.roleDie()
            }
        }
    }

    update(deltaTime: number) {
        if (this.curTouchPos) {
            this.node.setPosition(this.curTouchPos.x, -340)
        }
    }

    roleDie() {
        this.gameOver = true
        director.emit('gameOver')
        this.settlementBg.active = true
        this.unschedule(this.updateCountdown); 
        this.settlementBg.getChildByName('fail').active = true
        input.off(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)

        let goldNum = sys.localStorage.getItem('game031-goldNum')
        sys.localStorage.setItem('game031-goldNum', `${parseInt(goldNum) + this.curGoldCoinNum}`)
    }
}

