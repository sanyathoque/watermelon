import { Model } from '@nozbe/watermelondb';
import { date, field, readonly } from '@nozbe/watermelondb/decorators';

export default class Note extends Model {
  static table = 'notes';

  @field('note') note!: string;
  @field('desc') desc!: string | null;
  @readonly @date('created_at') createdAt!: number;
}
