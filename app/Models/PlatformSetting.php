<?php

namespace App\Models;

use Database\Factories\PlatformSettingFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $commission_percentage
 */
#[Fillable(['commission_percentage'])]
class PlatformSetting extends Model
{
    /** @use HasFactory<PlatformSettingFactory> */
    use HasFactory;

    /**
     * The platform uses one global settings record.
     */
    public const GLOBAL_ID = 1;

    /**
     * Get the global platform settings record.
     */
    public static function instance(): self
    {
        return static::query()->findOrFail(self::GLOBAL_ID);
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'commission_percentage' => 'decimal:2',
        ];
    }
}
