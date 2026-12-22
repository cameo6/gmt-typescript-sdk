import { operations } from '../../internal/operations';
import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { maybeMultipartFormRequestOptions } from '../../internal/uploads';

/**
 * Purchase history and management.
 */
export class Bulk extends APIResource {
  /** Returns a page of bulk purchases. */
  list(query?: BulkListParams, options?: RequestOptions): APIPromise<BulkListResponse> {
    return this._client.get(operations["getV1PurchasesBulk"], { query, ...options });
  }

  /**
   * Creates a new wholesale purchase for the specified country. Immediately debits
   * the balance and returns the purchase with the status “PENDING”.
   *
   * **Wholesale purchase creation process**
   *
   * 1. Checks the availability of the country and the user's balance.
   * 2. Reserves multiple accounts with the provider.
   * 3. Atomically debits the balance and creates a bulk purchase record.
   * 4. Returns the bulk purchase with the status “PENDING”.
   *
   * **Webhook notification.** Optionally provide `callback_url` to receive a webhook
   * when the archive is ready.
   *
   * **Next steps.** Call “GET /bulk/:purchaseId” to get the account archive link.
   *
   * @example
   * ```ts
   * const bulk = await client.purchases.bulk.create({
   *   country_code: 'US',
   *   quantity: 10,
   * });
   * ```
   */
  create(body: BulkCreateParams, options?: RequestOptions): APIPromise<BulkCreateResponse> {
    return this._client.post(
      operations["postV1PurchasesBulk"],
      maybeMultipartFormRequestOptions({ body, ...options }, this._client),
    );
  }

  /**
   * Returns the status of a bulk purchase, including details and link to download
   * archive.
   *
   * @example
   * ```ts
   * const bulk = await client.purchases.bulk.retrieve(12345);
   * ```
   */
  retrieve(purchaseID: number, options?: RequestOptions): APIPromise<BulkRetrieveResponse> {
    return this._client.get(operations["getV1PurchasesBulkByPurchase_id"](purchaseID), options);
  }

  /**
   * Download the archive file containing multiple accounts from a successful bulk
   * purchase
   *
   * @example
   * ```ts
   * const response = await client.purchases.bulk.download(12345);
   * const archive = await response.arrayBuffer();
   * ```
   */
  download(purchaseID: number, options?: RequestOptions): APIPromise<Response> {
    return this._client.get(operations["getV1PurchasesBulkByPurchase_idDownload"](purchaseID), {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
      __binaryResponse: true,
    });
  }
}

export interface BulkCreateResponse {
  /**
   * Unique ID of the bulk purchase request
   */
  bulk_purchase_id: number;

  /**
   * ISO 3166-1 alpha-2 country code.
   */
  country_code: string;

  /**
   * Bulk purchase creation timestamp
   */
  created_at: string;

  /**
   * Archive data (only populated when status is SUCCESS)
   */
  item: BulkCreateResponse.Item | null;

  /**
   * Price of a single account
   */
  price_per_account: BulkCreateResponse.PricePerAccount;

  /**
   * Number of accounts in this purchase
   */
  quantity: number;

  /**
   * Current status of bulk purchase
   */
  status: 'PENDING' | 'SUCCESS' | 'ERROR' | 'REFUND' | 'EXPIRED';

  /**
   * Total price for all accounts
   */
  total_price: BulkCreateResponse.TotalPrice;

  /**
   * Last update timestamp
   */
  updated_at: string;
}

export namespace BulkCreateResponse {
  /**
   * Archive data (only populated when status is SUCCESS)
   */
  export interface Item {
    /**
     * Path or URL to download the archive with accounts
     */
    archive_url: string;

    /**
     * Bulk purchase creation timestamp
     */
    created_at: string;

    /**
     * Archive/export ID with sessions
     */
    export_id: string;

    /**
     * Number of accounts in the archive
     */
    quantity: number;

    /**
     * Status of bulk purchase
     */
    status: 'PENDING' | 'SUCCESS' | 'ERROR' | 'REFUND' | 'EXPIRED';
  }

  /**
   * Price of a single account
   */
  export interface PricePerAccount {
    /**
     * Monetary amount as a string with up to 2 decimal places.
     */
    amount: string;

    /**
     * ISO 4217 currency code.
     */
    currency_code: string;
  }

  /**
   * Total price for all accounts
   */
  export interface TotalPrice {
    /**
     * Monetary amount as a string with up to 2 decimal places.
     */
    amount: string;

    /**
     * ISO 4217 currency code.
     */
    currency_code: string;
  }
}

export interface BulkRetrieveResponse {
  /** Number of accounts delivered, including any later refunded. */
  delivered_quantity?: number;
  refunded_quantity?: number;
  /**
   * Unique ID of the bulk purchase request
   */
  bulk_purchase_id: number;

  /**
   * ISO 3166-1 alpha-2 country code.
   */
  country_code: string;

  /**
   * Bulk purchase creation timestamp
   */
  created_at: string;

  /**
   * Archive data (only populated when status is SUCCESS)
   */
  item: BulkRetrieveResponse.Item | null;

  /**
   * Price of a single account
   */
  price_per_account: BulkRetrieveResponse.PricePerAccount;

  /**
   * Number of accounts in this purchase
   */
  quantity: number;

  /**
   * Current status of bulk purchase
   */
  status: 'PENDING' | 'SUCCESS' | 'ERROR' | 'REFUND' | 'EXPIRED';

  /**
   * Total price for all accounts
   */
  total_price: BulkRetrieveResponse.TotalPrice;

  /**
   * Last update timestamp
   */
  updated_at: string;
}

export namespace BulkRetrieveResponse {
  /**
   * Archive data (only populated when status is SUCCESS)
   */
  export interface Item {
    /**
     * Path or URL to download the archive with accounts
     */
    archive_url: string;

    /**
     * Bulk purchase creation timestamp
     */
    created_at: string;

    /**
     * Archive/export ID with sessions
     */
    export_id: string;

    /**
     * Number of accounts in the archive
     */
    quantity: number;

    /**
     * Status of bulk purchase
     */
    status: 'PENDING' | 'SUCCESS' | 'ERROR' | 'REFUND' | 'EXPIRED';
  }

  /**
   * Price of a single account
   */
  export interface PricePerAccount {
    /**
     * Monetary amount as a string with up to 2 decimal places.
     */
    amount: string;

    /**
     * ISO 4217 currency code.
     */
    currency_code: string;
  }

  /**
   * Total price for all accounts
   */
  export interface TotalPrice {
    /**
     * Monetary amount as a string with up to 2 decimal places.
     */
    amount: string;

    /**
     * ISO 4217 currency code.
     */
    currency_code: string;
  }
}

export interface BulkCreateParams {
  /**
   * ISO 3166-1 alpha-2 country code.
   */
  country_code: string;

  /**
   * Number of accounts to purchase
   */
  quantity: number;

  /**
   * URL to receive webhook notification when bulk archive is ready. POST request
   * will be sent with `WebhookBulkReadyPayload`.
   *
   * **Retry policy.** If your endpoint does not return HTTP 200, webhook will be
   * retried up to 3 times with delays: immediately, after 10 seconds, after 30
   * seconds. Any non-200 response triggers retry.
   */
  callback_url?: string;
}

export declare namespace Bulk {
  export {
    type BulkCreateResponse as BulkCreateResponse,
    type BulkRetrieveResponse as BulkRetrieveResponse,
    type BulkCreateParams as BulkCreateParams,
  };
}


export interface PurchasePageMeta {
  current_page: number;
  page_size: number;
  total_items: number;
  total_pages: number;
  has_next: boolean;
  has_previous: boolean;
}

export interface BulkListParams {
  page?: number;
  page_size?: number;
  sort?: 'date_asc' | 'date_desc';
  status?: BulkRetrieveResponse['status'];
}

export interface BulkListResponse {
  items: {
    bulk_purchase_id: number;
    country_code: string;
    quantity: number;
    status: BulkRetrieveResponse['status'];
    created_at: string;
    refunded_quantity: number;
    total_price: BulkRetrieveResponse.TotalPrice;
  }[];
  pagination: PurchasePageMeta;
}
