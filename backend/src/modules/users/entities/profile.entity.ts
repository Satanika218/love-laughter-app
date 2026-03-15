import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm';
import { User } from './user.entity';

@Entity('profiles')
export class Profile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'first_name', type: 'varchar', length: 100 })
  firstName: string;

  @Column({ name: 'date_of_birth', type: 'date' })
  dateOfBirth: string;

  @Column({ type: 'varchar', length: 50 })
  gender: string;

  @Column({ name: 'looking_for_gender', type: 'varchar', array: true, nullable: true })
  lookingForGender: string[] | null;

  @Column({ name: 'relationship_intent', type: 'varchar', length: 50, nullable: true })
  relationshipIntent: string | null;

  @Column({ type: 'text', nullable: true })
  bio: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  occupation: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  education: string | null;

  @Column({ name: 'height_cm', type: 'int', nullable: true })
  heightCm: number | null;

  @Column({ name: 'location_city', type: 'varchar', length: 255, nullable: true })
  locationCity: string | null;

  @Column({ name: 'location_country', type: 'varchar', length: 255, nullable: true })
  locationCountry: string | null;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  latitude: string | null;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  longitude: string | null;

  @Column({ name: 'max_distance_km', type: 'int', default: 50 })
  maxDistanceKm: number;

  @Column({ name: 'age_min', type: 'int', default: 18 })
  ageMin: number;

  @Column({ name: 'age_max', type: 'int', default: 99 })
  ageMax: number;

  @Column({ name: 'comedy_dna', type: 'varchar', length: 100, nullable: true })
  comedyDna: string | null;

  @Column({ name: 'favorite_movie_id', type: 'int', nullable: true })
  favoriteMovieId: number | null;

  @Column({ name: 'favorite_comedian_id', type: 'int', nullable: true })
  favoriteComedianId: number | null;

  @Column({ name: 'is_complete', type: 'boolean', default: false })
  isComplete: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;
}

