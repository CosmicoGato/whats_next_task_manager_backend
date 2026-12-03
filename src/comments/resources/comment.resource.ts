import { Comment } from "../entities/comment.entity.js";

export class CommentResource {
    static collection( comments: Comment[] ){
        return comments.map((comment) => this.toJson(comment));
    }

    static toJson(comment: Comment){
        return {
            id: comment.id,
            comment: comment.comment,
            createdBy: comment.user.name,
            createrId: comment.user.id,
            createdAt: comment.createdAt,
            updatedAt: comment.updatedAt,
        }
    }
}