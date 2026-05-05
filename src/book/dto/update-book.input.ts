import { CreateBookInput } from './create-book.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateBookInput extends PartialType(CreateBookInput) {
  @Field(() => String, {nullable: true})
  title?: string;

  @Field(() => String, {nullable: true})
  author?: string;
}
