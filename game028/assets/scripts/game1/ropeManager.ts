import { _decorator, Camera, Component, director, DistanceJoint2D, ERaycast2DType, ERigidBody2DType, EventMouse, EventTouch, find, Input, input, instantiate, Node, PhysicsSystem, PhysicsSystem2D, Prefab, RigidBody2D, UI, UITransform, v2, Vec2, Vec3, view } from 'cc';
let { ccclass, property } = _decorator;

@ccclass('ropeManager')
export class ropeManager extends Component {

    @property(Camera)
    camera: Camera = null;

    @property(Node)
    anchor: Node = null;

    @property(Node)
    ball: Node = null;

    @property(Prefab)
    ropeFragment: Prefab = null;

    screenSizeX: number = 640;
    screenSizeY: number = 1136;

    // 生成的绳子节点数量
    ropeFragmentNum: number = 40;
    // 每个绳子节点之间的距离
    ropeDistanse: number = 1.5;

    ropePieceArray = new Array();

    mouseStartVec3: Vec3 | null = null;
    mouseEndVec3: Vec3 | null = null;

    start() {

        let anchorRigidBidy = this.anchor.getComponent(RigidBody2D)

        for (let i = 0; i < this.ropeFragmentNum; i++) {
            let ropePiece = instantiate(this.ropeFragment)
            ropePiece.setParent(find("Canvas"))
            ropePiece.setSiblingIndex(2)
            this.ropePieceArray[i] = ropePiece

            let ropePieceDistanceJoint = ropePiece.getComponent(DistanceJoint2D)
            ropePieceDistanceJoint.maxLength = ropePiece.getComponent(UITransform).width
            if (i === 0) {
                ropePieceDistanceJoint.connectedBody = anchorRigidBidy
                ropePiece.setPosition(this.anchor.position.x, this.anchor.position.y - 30)
            } else {
                ropePieceDistanceJoint.connectedBody = this.ropePieceArray[i - 1].getComponent(RigidBody2D)
                ropePiece.setPosition(this.ropePieceArray[i - 1].position.x, this.ropePieceArray[i - 1].position.y - this.ropeDistanse)
                if (i === this.ropeFragmentNum - 1) {
                    let extraDistanceJoint = ropePiece.addComponent(DistanceJoint2D)
                    extraDistanceJoint.connectedBody = this.ball.getComponent(RigidBody2D)
                    extraDistanceJoint.autoCalcDistance = false
                    extraDistanceJoint.maxLength = 1
                    extraDistanceJoint.apply()
                }
            }
            ropePieceDistanceJoint.apply()
        }

        input.on(Input.EventType.MOUSE_DOWN, this.onMouseDown, this);
        input.on(Input.EventType.MOUSE_UP, this.onMouseUp, this);
        
        input.on(Input.EventType.TOUCH_START, this.onMouseDown, this);
        input.on(Input.EventType.TOUCH_END, this.onMouseUp, this);
    }

    onMouseDown(event: EventMouse | EventTouch) {
        let mouseStart = event.getLocation();
        this.mouseStartVec3 = new Vec3(mouseStart.x, mouseStart.y, 0);
    }

    onMouseUp(event: EventMouse | EventTouch) {
        let mouseEnd = event.getLocation();
        this.mouseEndVec3 = new Vec3(mouseEnd.x, mouseEnd.y, 0);

        let startWorldLocation = this.calcWorldLocation(this.mouseStartVec3)
        let endWorldLocation = this.calcWorldLocation(this.mouseEndVec3)

        let results = PhysicsSystem2D.instance.raycast(startWorldLocation, endWorldLocation)

        for (let i = 0; i < results.length; i++) {
            let collider = results[i].collider;
            if (collider.tag === 925) {
                let targetRigidBody = collider.getComponent(RigidBody2D)
                let targetDistanceJoint = collider.getComponent(DistanceJoint2D)

                if (startWorldLocation.x < endWorldLocation.x) {
                    targetRigidBody.applyForceToCenter(v2(300, 0), true)
                } else {
                    targetRigidBody.applyForceToCenter(v2(-300, 0), true)
                }

                targetDistanceJoint.connectedBody = null;
                targetDistanceJoint.apply()
            }
        }
    }

    // 计算鼠标点击的世界坐标
    calcWorldLocation(position: Vec3) {
        let worldLocation = new Vec3();
        this.camera.screenToWorld(position, worldLocation);

        let canvasTransform = this.node.getComponent(UITransform);

        let mouseLocation = canvasTransform.convertToNodeSpaceAR(worldLocation);
        let mouseWorldLocation = canvasTransform.convertToWorldSpaceAR(mouseLocation)

        return mouseWorldLocation
    }

    update(deltaTime: number) {

    }
}


