import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Community {
  id: number;
  name: string;
  description: string;
  location: string;
  memberCount: number;
  image: string;
  createdAt: string;
}

export interface CommunityMember {
  id: number;
  communityId: number;
  userId: number;
  userName: string;
  role: string;
  joinedAt: string;
}

export interface CommunityPost {
  id: number;
  communityId: number;
  userId: number;
  userName: string;
  title: string;
  content: string;
  likes: number;
  comments: number;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class CommunityService {
  private api = 'http://localhost:8080/api/communities';

  constructor(private http: HttpClient) {}

  getAllCommunities(): Observable<Community[]> {
    return this.http.get<Community[]>(this.api);
  }

  getCommunityById(id: number): Observable<Community> {
    return this.http.get<Community>(`${this.api}/${id}`);
  }

  createCommunity(community: Partial<Community>): Observable<Community> {
    return this.http.post<Community>(this.api, community);
  }

  updateCommunity(
    id: number,
    community: Partial<Community>,
  ): Observable<Community> {
    return this.http.put<Community>(`${this.api}/${id}`, community);
  }

  deleteCommunity(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }

  getCommunityMembers(communityId: number): Observable<CommunityMember[]> {
    return this.http.get<CommunityMember[]>(
      `${this.api}/${communityId}/members`,
    );
  }

  joinCommunity(communityId: number): Observable<CommunityMember> {
    return this.http.post<CommunityMember>(
      `${this.api}/${communityId}/join`,
      {},
    );
  }

  leaveCommunity(communityId: number): Observable<void> {
    return this.http.post<void>(`${this.api}/${communityId}/leave`, {});
  }

  getCommunityPosts(communityId: number): Observable<CommunityPost[]> {
    return this.http.get<CommunityPost[]>(`${this.api}/${communityId}/posts`);
  }

  createPost(
    communityId: number,
    post: Partial<CommunityPost>,
  ): Observable<CommunityPost> {
    return this.http.post<CommunityPost>(
      `${this.api}/${communityId}/posts`,
      post,
    );
  }

  updatePost(
    communityId: number,
    postId: number,
    post: Partial<CommunityPost>,
  ): Observable<CommunityPost> {
    return this.http.put<CommunityPost>(
      `${this.api}/${communityId}/posts/${postId}`,
      post,
    );
  }

  deletePost(communityId: number, postId: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${communityId}/posts/${postId}`);
  }

  likePost(communityId: number, postId: number): Observable<void> {
    return this.http.post<void>(
      `${this.api}/${communityId}/posts/${postId}/like`,
      {},
    );
  }

  unlikePost(communityId: number, postId: number): Observable<void> {
    return this.http.post<void>(
      `${this.api}/${communityId}/posts/${postId}/unlike`,
      {},
    );
  }
}
