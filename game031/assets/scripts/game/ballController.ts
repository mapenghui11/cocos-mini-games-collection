import { _decorator, CircleCollider2D, Collider2D, Component, Contact2DType, director, find, instantiate, IPhysics2DContact, Node, Prefab, RigidBody2D, sys, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('ballController')
export class ballController extends Component {

    ballHp: number = 0;

    // 技能2: 子弹的攻击力
    attackPoint: number = 10;
    // 技能3: 爆金币的概率
    income: number = 6;

    ballScaleX: number = 0;

    @property(Prefab)
    ballPrefab: Prefab = null;

    @property(Prefab)
    goldCoinPrefab: Prefab = null;

    onLoad() {
        // 设置伤害属性
        let skill2Index = parseInt(sys.localStorage.getItem(`game031-skill2Index`))
        this.attackPoint += skill2Index
        console.log('skill2:', skill2Index, this.attackPoint)

        // 设置收入属性
        let skill3Index = parseInt(sys.localStorage.getItem(`game031-skill3Index`))
        this.income -= skill3Index / 2
        console.log('skill3:', skill3Index, this.income)
    }

    start() {
        let collider = this.node.getComponent(CircleCollider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        this.ballScaleX = this.node.scale.x
        this.ballHp = this.ballScaleX * 100 / 2
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 111) {
            this.ballHp -= this.attackPoint
            if (this.ballHp <= 0) {
                this.schedule(() => {
                    this.node.destroy()
                    director.emit("destoryBall")
                }, 0)
                if (this.ballScaleX >= 0.5) {
                    this.createBallPrefab(-1)
                    this.createBallPrefab(1)
                } else {
                    let isCreateGold = this.getRandom(0, this.income)
                    console.log(isCreateGold)
                    if (isCreateGold === 0) {
                        this.createGoldCoinPrefab(-2)
                        this.createGoldCoinPrefab(2)
                    }
                }
            }
        }
    }

    createBallPrefab(direction: number) {
        this.schedule(() => {
            let targetPos = this.node.position
            let ball = instantiate(this.ballPrefab);
            ball.setParent(find('Canvas')); 
            ball.setSiblingIndex(3)
            ball.setPosition(targetPos.x, targetPos.y)
            ball.setScale(this.ballScaleX / 2, this.ballScaleX / 2)
            ball.getComponent(RigidBody2D).linearVelocity = new Vec2(direction, 6);
        }, 0)
    }

    createGoldCoinPrefab(direction: number) {
        this.schedule(() => {
            let targetPos = this.node.position
            let ball = instantiate(this.goldCoinPrefab);
            ball.setParent(find('Canvas')); 
            ball.setSiblingIndex(3)
            ball.setPosition(targetPos.x, targetPos.y)
            ball.getComponent(RigidBody2D).linearVelocity = new Vec2(direction, 6);
        }, 0)
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

