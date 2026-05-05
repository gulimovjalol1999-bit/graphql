import { Field, ObjectType, Int } from '@nestjs/graphql';

@ObjectType()
export class DeleteCount {
  @Field(() => Int)
  deleteCount!: number;
}