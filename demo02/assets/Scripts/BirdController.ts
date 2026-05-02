import { _decorator, BoxCollider2D, CircleCollider2D, Collider2D, Component, Contact2DType, director, input, Input, IPhysics2DContact, Label, Node, PhysicsSystem2D, RigidBody2D, Sprite, SpriteFrame, sys, v2, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('BirdController')
export class BirdController extends Component {

    fly_y: number = 140;

    @property(Node)
    isGameOver: Node;

    @property(Label)
    showScore: Label;

    @property(Label)
    showGoldenNum: Label;

    score: number = 0;

    goldenNum: number = 0;

    // 默认角色
    roleId : number = 0;

    // 玩家所拥有的角色列表, 默认只有一个
    playerRolesList = ['0']; 

    onLoad() {
        // 清除角色id缓存
        // sys.localStorage.removeItem('playerRolesList');
        // console.log('当前角色id', this.roleId);

        let playerRoles = sys.localStorage.getItem('playerRolesList');

        if (playerRoles === null) {
            const playerRolesStr = JSON.stringify(this.playerRolesList);
            sys.localStorage.setItem('playerRolesList', playerRolesStr);

            console.log(playerRolesStr);
        }

        let roleId = sys.localStorage.getItem('curRole');

        if (roleId === null) {
            roleId = this.roleId;
        }
        
        console.log('目标角色id', roleId);

        let allRole = director.getScene().getChildByPath('Canvas/AllRole');

        let allChildren = allRole.children

        // 遍历所有角色节点
        for (let i = 0; i < allChildren.length; i++) {
            // 获取当前使用角色节点
            if (allChildren[i].active === true) {
                // 如果目标角色为角色B
                console.log('当前角色', allChildren[i].name, i);
                if (roleId === '1') {
                    allChildren[i].active = false;
                    allChildren[1].active = true;
                } else if (roleId === '2') {
                    allChildren[i].active = false;
                    allChildren[2].active = true;
                }  else if (roleId === '3') {
                    allChildren[i].active = false;
                    allChildren[3].active = true;
                } else if (roleId === '4') {
                    allChildren[i].active = false;
                    allChildren[4].active = true;
                } 
            }
        }
    }

    start() {
        // 监听鼠标点击事件
        input.on(Input.EventType.MOUSE_DOWN, this.onMouseDown, this);
        // 监听小鸟是否开启重力系统
        director.on('OpenDynamic', this.openDynamic, this);

        // 开启碰撞系统
        let collider = this.node.getComponent(CircleCollider2D);
        // 注册碰撞事件
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
    }

    onMouseDown() {
        let rbody = this.getComponent(RigidBody2D)
        rbody.applyForce(v2(0, this.fly_y), v2(0, 0), true);
    }

    openDynamic() {
        let rigidBody = this.node.getComponent(RigidBody2D);
        if (rigidBody) {
            rigidBody.enabled = true;
            console.log(rigidBody.enabled);
        }
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        // 判断碰撞体的 tag 属性
        if (box_collier.tag === 1) {
            this.scheduleOnce(() => {
                this.node.destroy();
                this.isGameOver.active = true;

                // 从存储中获取最高分
                let highScore = sys.localStorage.getItem("highScore");
                let goldCoinsNum = sys.localStorage.getItem('goldCoinsNum');
                console.log('从存储中获取最高分', goldCoinsNum);
                
                if (highScore == null) {
                    // 如果本地存储中没有保存最高分，则默认为0
                    highScore = 0;  
                } else if (highScore < this.score) {
                    // 如果本地存储的最高分小于当前分数, 则设置新的分数为最高分
                    sys.localStorage.setItem("highScore", this.score.toString());
                }

                if (goldCoinsNum == null) {
                    goldCoinsNum = 0;  
                    sys.localStorage.setItem("goldCoinsNum", goldCoinsNum);
                } else {
                    goldCoinsNum = parseInt(goldCoinsNum) + this.goldenNum;
                    sys.localStorage.setItem("goldCoinsNum", parseInt(goldCoinsNum));
                }

                director.emit('bird_die');
            }, 0);

        } else if (box_collier.tag === 0) {
            this.score++;
            this.showScore.string = this.score + '';
        } else if (box_collier.tag === 7) {
            this.goldenNum++;
            this.showGoldenNum.string = this.goldenNum + '';
        }
    }
}


